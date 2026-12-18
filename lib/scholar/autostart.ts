// Set by the form on the home page just before it opens /google-scholar?url=…;
// only then does the test start by itself (components/scholar/scholar-check.tsx).
// A link or frame on another site cannot set it, so it cannot run tests from
// its visitors' addresses.
export const AUTOSTART_KEY = "scholar-check-autostart"
