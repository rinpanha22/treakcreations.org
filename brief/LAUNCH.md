# Launch day

Only start when Salin, the owner, has seen the test site and agreed. Guide the user one step at a time. The user changes the DNS, not Claude.

## Before
- [ ] Salin has agreed, and missing facts are filled in
- [ ] The user has exported the DNS records from Wix (Settings > Domains > DNS Records > Export)
- [ ] Known: does anyone use an @treakcreations.org email address?
- [ ] Known: where is the domain registered, and when does it renew?
- [ ] The GitHub account belongs to the organisation, or Salin also has admin access
- [ ] `noindex` removed, redirect pages work, sitemap.xml and robots.txt added

## Steps
Check GitHub's current instructions first: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
1. In GitHub, verify the domain for the account. This adds a TXT record.
2. In the repository's Pages settings, add `www.treakcreations.org` as the custom domain. Do this BEFORE changing the DNS.
3. In Wix DNS, replace the three A records for treakcreations.org (185.230.63.107, 185.230.63.186, 185.230.63.171) with GitHub's four: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
4. Change the `www` CNAME to `<account>.github.io`, without the repository name.
5. Do NOT change the `webmail` record, MX records or other TXT records. They may be for email.
6. Wait. It can take up to 48 hours. Then turn on "Enforce HTTPS" in GitHub.
7. Test every page, every old link, WhatsApp, email and the map on a phone. If the organisation uses email on this domain, send a test message.

## If it goes wrong
Put the old records back from the exported file. The Wix site will return.

## After
Keep Wix for a few weeks. Before cancelling the Wix plan, check that the domain and its DNS will stay active, because the DNS records are managed inside Wix.
