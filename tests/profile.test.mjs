import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

// The "app" this repository represents is a GitHub profile README.
// The repo name (muhassan724-droid/muhassan724-droid) matches the username,
// so its README.md renders on the production profile page at
// https://github.com/muhassan724-droid. These sample tests verify that the
// production profile page renders and shows content from this repo's README.
// No credentials are required for these public, read-only checks.

describe("GitHub profile page (production)", () => {
  it("renders the profile page for muhassan724-droid", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({
      url: "https://github.com/muhassan724-droid",
    });

    // Give the profile page time to load.
    await testdriver.wait(3000);

    const loaded = await testdriver.assert(
      "the GitHub profile page for the user muhassan724-droid is displayed",
    );
    expect(loaded).toBeTruthy();
  });

  it("shows README content from this repository on the profile", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({
      url: "https://github.com/muhassan724-droid",
    });

    await testdriver.wait(3000);

    // The profile README (this repo's README.md) describes what the user builds.
    const readmeVisible = await testdriver.assert(
      "the page shows profile README text about building AI agents, SaaS platforms, or automation",
    );
    expect(readmeVisible).toBeTruthy();
  });
});
