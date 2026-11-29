# Zprovoznění kontaktního formuláře

Formulář odešle poptávku na `info@metadev.cz` až po nastavení těchto proměnných pro **Preview i Production** v projektu Vercel `metadevelopmentsite`:

| Proměnná | Hodnota |
| --- | --- |
| `ZOHO_SMTP_HOST` | Přesná adresa serveru ze sekce **Server Configurations Details** v účtu Zoho Mail. Podle tarifu a datového centra se liší. |
| `ZOHO_SMTP_USER` | Adresa Zoho účtu, ze kterého se pošta odešle (nebo jeho povolený alias). |
| `ZOHO_SMTP_PASSWORD` | Heslo pro aplikaci vytvořené v Zoho pro tento účel, pokud je vyžadováno. Zadává se pouze do Vercelu, nikdy do repozitáře ani do chatu. |

Po uložení proměnných je nutné **znovu nasadit** nejprve testovací verzi. `GET /api/contact` musí vrátit `{"available":true}`. Pak odešlete testovací poptávku a ověřte doručení v Zoho. Úspěšná zpráva na webu se zobrazí až poté, co poštovní server odeslání přijme. Pokud nastavení chybí nebo odeslání selže, web nabídne e-mailový kontakt a netvrdí, že poptávka odešla. Po úspěšném testu lze stejnou verzi nasadit na hlavní web.

Funkce běží v regionu `fra1` (Frankfurt). Po každé změně poštovního nastavení je potřeba znovu ověřit doručení.

Podklady: [Zoho SMTP](https://www.zoho.com/mail/help/zoho-smtp.html), [Zoho hesla pro aplikace](https://help.zoho.com/portal/en/kb/crm/connect-with-customers/email/user-functions/articles/email-configuration-for-imap-and-pop3), [Vercel proměnné prostředí](https://vercel.com/docs/environment-variables/managing-environment-variables).
