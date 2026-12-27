using System.Text;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Ordo.Api.Data;
using Ordo.Api.Endpoints.Auth;
using Ordo.Api.Endpoints.Boards;
using Ordo.Api.Endpoints.Boards.Invite;
using Ordo.Api.Endpoints.Boards.Member;
using Ordo.Api.Entities;
using Ordo.Api.Extensions;
using Ordo.Api.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection"))
);

builder
    .Services.AddIdentityCore<User>(options =>
    {
        options.Password.RequiredLength = 8;
        options.Password.RequireLowercase = true;
        options.Password.RequireUppercase = true;
        options.Password.RequireDigit = true;
        options.Password.RequireNonAlphanumeric = true;

        options.User.RequireUniqueEmail = true;
    })
    .AddEntityFrameworkStores<AppDbContext>()
    .AddDefaultTokenProviders();

var origins = builder.Configuration.GetSection("Cors:Origins").Get<string[]>() ?? [];

builder.Services.AddCors(option =>
    option.AddPolicy("Frontend", policy =>
        policy
            .WithOrigins(origins)
            .WithHeaders("Content-Type", "Authorization")
            .WithMethods("GET", "POST", "PUT", "PATCH", "DELETE")
            .AllowCredentials()
    )
);

builder.Services.AddRateLimiting();

builder
    .Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        var jwt = builder.Configuration.GetSection("Jwt");
        options.MapInboundClaims = false;
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = jwt["Issuer"],
            ValidateAudience = true,
            ValidAudience = jwt["Audience"],
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwt["Key"]!)),
            ValidateLifetime = true,
            ClockSkew = TimeSpan.FromSeconds(30),
        };
    });

builder.Services.Configure<DataProtectionTokenProviderOptions>(option =>
    option.TokenLifespan = TimeSpan.FromHours(24)
);
builder.Services.AddScoped<EmailConfirmationService>();
builder.Services.AddScoped<TokenService>();
builder.Services.AddScoped<EmailForgotPasswordService>();
builder.Services.AddScoped<BoardInviteEmailService>();
builder.Services.AddSingleton<FrontendLinks>();
builder.Services.AddDataProtection();
builder.Services.AddSingleton<EmailService>();
builder.Services.AddScoped<EmailOutbox>();
builder.Services.AddHostedService<EmailOutboxProcessor>();
builder.Services.AddAuthorization();

var app = builder.Build();

app.UseCors("Frontend");
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

app.MapRegisterUser();
app.MapResendConfirmationEmail();
app.MapVerifyEmail();
app.MapLoginUser();
app.MapForgotPassword();
app.MapChangePassword();
app.MapGetUserDetails();
app.MapRefreshAccessToken();
app.MapLogoutUser();
app.MapCreateBoard();
app.MapGetBoards();
app.MapDeleteBoard();
app.MapGetBoardDetails();
app.MapSendInvite();
app.MapGetInvite();
app.MapDeclineInvite();
app.MapAcceptInvite();
app.MapGetPendingInvites();
app.MapCancelInvite();
app.MapResendInvite();
app.MapDeleteMember();
app.MapUpdateMemberRole();
app.MapUpdateBoard();

app.Run();
