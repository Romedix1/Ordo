using System.Net;

namespace Ordo.Api.Services;

public static class EmailTemplates
{
    public const string LogoCid = "ordo-logo";

    private const string Font = "Geist,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

    public static string ConfirmEmail(string name, string link)
    {
        var safeName = WebUtility.HtmlEncode(name);

        return Layout(
            title: "Confirm your Ordo account",
            preheader: "Confirm your email to activate your Ordo account.",
            heading: "Confirm your email",
            intro: $"Hi {safeName}, thanks for signing up for Ordo. Confirm your email address to activate your account and start organizing your projects.",
            buttonLabel: "Confirm email",
            link: link,
            footer: "This link expires in 24 hours. If you didn't create an Ordo account, you can safely ignore this email."
        );
    }

    public static string ResetPassword(string name, string link)
    {
        var safeName = WebUtility.HtmlEncode(name);

        return Layout(
            title: "Reset your Ordo password",
            preheader: "Use this link to choose a new password for your Ordo account.",
            heading: "Reset your password",
            intro: $"Hi {safeName}, we received a request to reset the password for your Ordo account. Click the button below to choose a new one.",
            buttonLabel: "Reset password",
            link: link,
            footer: "This link expires in 24 hours. If you didn't request a password reset, you can safely ignore this email. Your password won't change."
        );
    }

    public static string BoardInvite(string inviterName, string boardName, string link)
    {
        var safeInviter = WebUtility.HtmlEncode(inviterName);
        var safeBoard = WebUtility.HtmlEncode(boardName);

        return Layout(
            title: "You've been invited to an Ordo board",
            preheader: $"{safeInviter} invited you to collaborate on {safeBoard} in Ordo.",
            heading: "You've been invited",
            intro: $"{safeInviter} invited you to join the board <strong style=\"color:#fafafa; font-weight:600;\">{safeBoard}</strong> in Ordo. Accept the invitation to start collaborating.",
            buttonLabel: "Accept invitation",
            link: link,
            footer: "This invitation expires in 7 days. If you weren't expecting this invitation, you can safely ignore this email."
        );
    }

    private static string Layout(
        string title,
        string preheader,
        string heading,
        string intro,
        string buttonLabel,
        string link,
        string footer
    )
    {
        var safeLink = WebUtility.HtmlEncode(link);

        return $$"""
              <!doctype html>
              <html lang="en">
                <head>
                  <meta charset="utf-8">
                  <meta name="viewport" content="width=device-width, initial-scale=1">
                  <meta name="color-scheme" content="dark">
                  <meta name="supported-color-schemes" content="dark">
                  <title>{{title}}</title>
                </head>
                <body style="margin:0; padding:0; background-color:#09090b;">
                  <div style="display:none; max-height:0; overflow:hidden; opacity:0; color:#09090b;">{{preheader}}</div>
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#09090b" style="background-color:#09090b;">
                    <tr>
                      <td align="center" style="padding:40px 16px;">
                        <table role="presentation" width="480" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:480px;">
                          <tr>
                            <td align="center" style="padding-bottom:24px;">
                              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                  <td style="vertical-align:middle; padding-right:10px;">
                                    <img src="cid:{{LogoCid}}" width="32" height="32" alt="Ordo" style="display:block; width:32px; height:32px; border:0; outline:none; text-decoration:none;">
                                  </td>
                                  <td style="vertical-align:middle; font-family:{{Font}}; font-size:22px; line-height:32px; font-weight:600; color:#fafafa;">Ordo</td>
                                </tr>
                              </table>
                            </td>
                          </tr>

                          <tr>
                            <td bgcolor="#18181b" style="background-color:#18181b; border:1px solid #27272a; border-radius:16px; padding:32px;">
                              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                  <td style="font-family:{{Font}}; font-size:24px; line-height:32px; font-weight:600; color:#fafafa; padding-bottom:8px;">{{heading}}</td>
                                </tr>
                                <tr>
                                  <td style="font-family:{{Font}}; font-size:14px; line-height:22px; color:#a1a1aa; padding-bottom:24px;">{{intro}}</td>
                                </tr>

                                <tr>
                                  <td style="padding-bottom:24px;">
                                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                                      <tr>
                                        <td bgcolor="#818cf8" style="background-color:#818cf8; border-radius:8px;">
                                          <a href="{{safeLink}}" style="display:block; padding:10px 20px; font-family:{{Font}}; font-size:14px; line-height:20px; font-weight:500; color:#09090b; text-decoration:none; border-radius:8px;">{{buttonLabel}}</a>
                                        </td>
                                      </tr>
                                    </table>
                                  </td>
                                </tr>

                                <tr>
                                  <td style="border-top:1px solid #27272a; padding-top:20px; font-family:{{Font}}; font-size:12px; line-height:18px; color:#a1a1aa;">
                                    Button not working? Paste this link into your browser:<br>
                                    <a href="{{safeLink}}" style="color:#818cf8; text-decoration:none; word-break:break-all;">{{safeLink}}</a>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>

                          <tr>
                            <td align="center" style="padding-top:24px; font-family:{{Font}}; font-size:12px; line-height:18px; color:#71717a;">
                              {{footer}}
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </body>
              </html>
            """;
    }
}
