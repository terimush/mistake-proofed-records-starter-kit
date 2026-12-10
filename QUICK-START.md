# Quick start

Set up the ready-made lists, flows and app on your own SharePoint site, then prove the gates work with one made-up
record.

> **This is a draft, tried by its author only.** The steps were run once on a new site, partly by a tool rather
> than by hand. The app file was then changed to make its text grow with the window; the new one has been imported
> and opened, but no record has been written with it. [Quick setup](docs/14-list-setup-script.md) lists what was and was not tried. It runs on SharePoint lists
> (Route A), which has no column-level permissions.

## What you need

- A Microsoft 365 work account with SharePoint, Power Automate and Power Apps.
- A **new, empty SharePoint team site** where you are an owner. Someone else may have to create it for you.
- This kit on your computer: on GitHub choose **Code**, then **Download ZIP**, and unzip it.

---

## 1. Make the lists

1. Open `tools/setup-lists.js` and read it. Anything pasted into a browser console runs with your sign-in.
2. Open your new site, press **F12** and choose **Console**.
3. Paste the whole file and press **Enter**. Your browser may first ask you to type `allow pasting`.
4. Read the plan it shows, then choose **OK**.

**It worked if** the console says `Done. Created 9 lists` and prints a **setup code**, one line starting
`{"site":`. Copy that whole line.

**If not:** the message says what happened. If it stopped part way, use a new site and run it again.

## 2. Fill in your files

1. In the unzipped folder, double-click `tools/prepare.html`.
2. Paste the setup code and press **Get my files ready**.
3. Save both files.

**It worked if** the page says `Ready. Save both files.` and you have `AllFlows.zip` and
`Quality_Records_App.msapp`.

**If not:** `That is not the setup code` means only part of the line was copied.

## 3. Import the flows

1. In Power Automate: **My flows**, **Import**, **Import Package (Legacy)**.
2. Choose `AllFlows.zip`.
3. Choose your SharePoint connection, then **Import**.

**It worked if** it says all package resources were successfully imported, and sixteen flows are in **My flows**.

## 4. Switch the flows on

They arrive switched off. In **My flows**, switch on each of the sixteen.

**It worked if** none of the sixteen is still off.

## 5. Import the app

1. In Power Apps: **Apps**, **Import app**, **From file (.msapp)**.
2. Choose `Quality_Records_App.msapp` and **allow** its two connections.
3. Press **Ctrl+S**, type a **new name** and press **Save**.
4. Publish, then open the published app. It asks you to allow the connections once more.

> **Do not pick an app in the "Replace existing" list.** It can open by itself while you type the name. If the
> button reads **Replace** instead of **Save**, press **Cancel** and start again, unless you mean to overwrite
> that app.

**It worked if** the published app opens on **QMS home**.

## 6. Set the app's web address

This lets each record show a link to itself.

1. In Power Apps, open the app's **Details** and copy its web link.
2. In the app: **Admin**, **Settings**. Paste the link, give a reason and press **Save and log**.

**It worked if** the setting reads `Set` and, after reopening the app, a record shows its link.

## 7. Prove a gate works

Use made-up data.

1. **Incoming inspection**, **New receipt**: number `TEST-1`, any made-up item and supplier, quantity received
   `5`. Press **Create Draft**.
2. Open `TEST-1`. Press **Refresh** until the checklist says the inspector e-mail is filled in. A flow does that.
3. Enter quantity checked `6`, result **Accept**, and press **Move to Inspected**.
   **The list should refuse it**, because you cannot check more than you received.
4. Change quantity checked to `5` and press **Move to Inspected** again.
5. Press **Refresh** until it says the flow has confirmed the stage. Then move to **Dispositioned**, and then to
   **Closed**, waiting for the flow each time.

**It worked if** step 3 was refused and the record ends **Closed and confirmed**.

**If a stage is never confirmed:** check that all sixteen flows are on, then press **Save changes** on the record.

---

## Next

- A receipt that is not accepted needs a non-conformance:
  [how to link one](docs/14-list-setup-script.md#a-receipt-that-is-not-accepted).
- Before you rely on any of it, run the [validation and test plan](docs/06-validation-and-test-plan.md).
- Something not working? [Troubleshooting and FAQ](docs/08-troubleshooting-and-faq.md).
