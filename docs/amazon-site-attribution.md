# Amazon attribution by site

Tracking IDs created and verified in Associates Central on 6 December 2026,
under store `homenuraen05-21`. The Italian ID was also listed in amazon.it
SiteStripe under that store. These IDs take effect when this change is
deployed to production; the deployment timestamp is the cutover.

| Market | Homenura | Homavise (unchanged) |
| --- | --- | --- |
| FR | homenuraen05-21 | homavisefr-21 |
| UK | homenurauk-21 on amazon.co.uk, homenuraen05-21 on amazon.fr | homaviseuk-21 |
| DE | homenurade-21 | homavisede-21 |
| ES | homenuraes-21 | homavisees-21 |
| IT | homenurait-21 | homaviseit-21 |
| NL | homenuranl03-21 | homavisenl-21 |
| PL | homenurapl-21 | homavisepl-21 |
| SE | homenurase-21 | homavisese-21 |
| US | homenuraus-21 | homaviseus-21 |
| CA | homenuraca-21 | homaviseca-21 |

Filter Amazon reports by these exact tracking IDs to separate future link
traffic and orders by site. The account/store total combines both sites.
Keep all old IDs: past international traffic and orders may belong to either
site and cannot be reattributed retrospectively. Previously opened or cached
links and delayed orders may still appear under old IDs after the cutover.
These IDs distinguish sites, with the French and English editions sharing the same Amazon.fr tracking ID. Affiliate click events still identify the English edition and link destination.

Verified British Creators API offers link to amazon.co.uk. English Amazon.fr fallback links use the French store ID and can use Global Earning. The Dutch name without a numeric suffix was
unavailable; Amazon created `homenuranl03-21` instead.
