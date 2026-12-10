# Flow package

`AllFlows.zip` holds the kit's sixteen Power Automate flows (F1a to F11) in one package, with placeholders for your
site address and list identifiers. Do not import it as it is: fill it in with `tools/prepare.html` first. The steps
are in [Quick setup](../docs/14-list-setup-script.md). The single-flow zips beside it are what the package is built from
(`tools/build-flow-package.py`); you do not need them.

These flows are for Route A (SharePoint lists). On Route A, gate conditions are enforced by list validation on every
write path, but there are no column-level permissions, so a field can be altered after its stage has passed until
closure. Route B is where per-column, per-record, stage-conditional locking becomes available. See
[Implementation guide](../docs/03-implementation-guide.md).

## What was tried

Tried by the author only, in one tenant, on 9 and 10 December 2026. The sixteen flows, imported on a new site, were
switched on and one record was walked from Draft to Closed with its non-conformance and corrective action; the nightly
check and the archive job were run by hand. Later the single package imported all sixteen at once, they switched on,
and one of them was seen to run.

Not tried: another tenant, a person other than the author, the full record walk with the flows imported from the
single package, every refusal path, or leaving the flows running for days. Environments with a Dataverse database turn
off this import route (Microsoft shows "Create in Dataverse solutions"); use a plain environment, such as the default
one in a Microsoft 365 tenant.
