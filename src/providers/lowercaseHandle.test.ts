import { describe, expect, it } from "bun:test";
import type { OrganizationClaim } from "@omnidotdev/providers";
import { findWorkspaceBySlug } from "@/providers/WorkspaceProvider";
import { Route } from "@/routes/_app";

/** Where the workspace layout's `beforeLoad` sent `href`, or undefined */
const redirectFor = (
  href: string,
): { href?: string; statusCode?: number } | undefined => {
  try {
    (
      Route.options.beforeLoad as unknown as (ctx: {
        context: { session: { user: object } };
        location: { href: string };
      }) => void
    )({ context: { session: { user: {} } }, location: { href } });
    return undefined;
  } catch (error) {
    return (error as { options: { href?: string; statusCode?: number } })
      .options;
  }
};

describe("workspace handle addresses", () => {
  it("move a handle with capitals to its lowercase form for good", () => {
    expect(redirectFor("/@Acme/~/ledger?account=AR-1#Top")).toEqual(
      expect.objectContaining({
        href: "/@acme/~/ledger?account=AR-1#Top",
        statusCode: 301,
      }),
    );
  });

  it("keep ids and keys after the handle as sent", () => {
    expect(redirectFor("/@ACME/~/invoices/INV-42")).toEqual(
      expect.objectContaining({ href: "/@acme/~/invoices/INV-42" }),
    );
  });

  it("leave a lowercase handle alone", () => {
    expect(redirectFor("/@acme/~/invoices/INV-42")).toBeUndefined();
  });
});

describe("findWorkspaceBySlug", () => {
  const workspaces = [
    { id: "1", slug: "acme" },
    { id: "2", slug: "Old-Handle" },
  ] as OrganizationClaim[];

  it("finds a workspace whatever the case of its slug", () => {
    expect(findWorkspaceBySlug(workspaces, "acme")?.id).toBe("1");
    expect(findWorkspaceBySlug(workspaces, "old-handle")?.id).toBe("2");
    expect(findWorkspaceBySlug(workspaces, "nope")).toBeUndefined();
  });
});
