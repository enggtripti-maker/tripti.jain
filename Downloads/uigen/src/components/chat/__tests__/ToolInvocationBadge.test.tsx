import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolInvocationBadge, getToolLabel } from "../ToolInvocationBadge";

afterEach(() => {
  cleanup();
});

// ---------------------------------------------------------------------------
// getToolLabel — pure function tests
// ---------------------------------------------------------------------------

test("getToolLabel: str_replace_editor create", () => {
  expect(getToolLabel("str_replace_editor", { command: "create", path: "/App.jsx" })).toBe(
    "Creating /App.jsx"
  );
});

test("getToolLabel: str_replace_editor str_replace", () => {
  expect(
    getToolLabel("str_replace_editor", { command: "str_replace", path: "/components/Card.jsx" })
  ).toBe("Editing /components/Card.jsx");
});

test("getToolLabel: str_replace_editor insert", () => {
  expect(getToolLabel("str_replace_editor", { command: "insert", path: "/App.jsx" })).toBe(
    "Editing /App.jsx"
  );
});

test("getToolLabel: str_replace_editor view", () => {
  expect(getToolLabel("str_replace_editor", { command: "view", path: "/App.jsx" })).toBe(
    "Viewing /App.jsx"
  );
});

test("getToolLabel: str_replace_editor undo_edit", () => {
  expect(getToolLabel("str_replace_editor", { command: "undo_edit", path: "/App.jsx" })).toBe(
    "Undoing edit in /App.jsx"
  );
});

test("getToolLabel: str_replace_editor unknown command with path", () => {
  expect(getToolLabel("str_replace_editor", { command: "unknown", path: "/App.jsx" })).toBe(
    "Working on /App.jsx"
  );
});

test("getToolLabel: str_replace_editor missing command and path", () => {
  expect(getToolLabel("str_replace_editor", {})).toBe("Processing file");
});

test("getToolLabel: file_manager rename", () => {
  expect(
    getToolLabel("file_manager", { command: "rename", path: "/OldName.jsx", new_path: "/NewName.jsx" })
  ).toBe("Renaming /OldName.jsx → /NewName.jsx");
});

test("getToolLabel: file_manager delete", () => {
  expect(getToolLabel("file_manager", { command: "delete", path: "/Button.jsx" })).toBe(
    "Deleting /Button.jsx"
  );
});

test("getToolLabel: file_manager unknown command with path", () => {
  expect(getToolLabel("file_manager", { command: "unknown", path: "/App.jsx" })).toBe(
    "Managing /App.jsx"
  );
});

test("getToolLabel: unknown tool name returns tool name", () => {
  expect(getToolLabel("some_other_tool", {})).toBe("some_other_tool");
});

// ---------------------------------------------------------------------------
// ToolInvocationBadge — component rendering tests
// ---------------------------------------------------------------------------

test("ToolInvocationBadge renders friendly label for create command", () => {
  render(
    <ToolInvocationBadge
      toolInvocation={{
        toolCallId: "1",
        toolName: "str_replace_editor",
        args: { command: "create", path: "/App.jsx" },
        state: "result",
        result: "Success",
      }}
    />
  );

  expect(screen.getByText("Creating /App.jsx")).toBeDefined();
});

test("ToolInvocationBadge renders friendly label for str_replace command", () => {
  render(
    <ToolInvocationBadge
      toolInvocation={{
        toolCallId: "2",
        toolName: "str_replace_editor",
        args: { command: "str_replace", path: "/components/Button.jsx" },
        state: "result",
        result: "Success",
      }}
    />
  );

  expect(screen.getByText("Editing /components/Button.jsx")).toBeDefined();
});

test("ToolInvocationBadge renders friendly label for file_manager delete", () => {
  render(
    <ToolInvocationBadge
      toolInvocation={{
        toolCallId: "3",
        toolName: "file_manager",
        args: { command: "delete", path: "/OldComponent.jsx" },
        state: "result",
        result: "Success",
      }}
    />
  );

  expect(screen.getByText("Deleting /OldComponent.jsx")).toBeDefined();
});

test("ToolInvocationBadge renders friendly label for file_manager rename", () => {
  render(
    <ToolInvocationBadge
      toolInvocation={{
        toolCallId: "4",
        toolName: "file_manager",
        args: { command: "rename", path: "/Old.jsx", new_path: "/New.jsx" },
        state: "result",
        result: "Success",
      }}
    />
  );

  expect(screen.getByText("Renaming /Old.jsx → /New.jsx")).toBeDefined();
});

test("ToolInvocationBadge shows spinner when pending (state: call)", () => {
  const { container } = render(
    <ToolInvocationBadge
      toolInvocation={{
        toolCallId: "5",
        toolName: "str_replace_editor",
        args: { command: "create", path: "/App.jsx" },
        state: "call",
      }}
    />
  );

  expect(container.querySelector(".animate-spin")).toBeDefined();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});

test("ToolInvocationBadge shows spinner when partially streaming (state: partial-call)", () => {
  const { container } = render(
    <ToolInvocationBadge
      toolInvocation={{
        toolCallId: "6",
        toolName: "str_replace_editor",
        args: { command: "create", path: "/App.jsx" },
        state: "partial-call",
      }}
    />
  );

  expect(container.querySelector(".animate-spin")).toBeDefined();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});

test("ToolInvocationBadge shows green dot when done (state: result)", () => {
  const { container } = render(
    <ToolInvocationBadge
      toolInvocation={{
        toolCallId: "7",
        toolName: "str_replace_editor",
        args: { command: "create", path: "/App.jsx" },
        state: "result",
        result: "Success",
      }}
    />
  );

  expect(container.querySelector(".bg-emerald-500")).toBeDefined();
  expect(container.querySelector(".animate-spin")).toBeNull();
});

test("ToolInvocationBadge does not show green dot when result is missing", () => {
  const { container } = render(
    <ToolInvocationBadge
      toolInvocation={{
        toolCallId: "8",
        toolName: "str_replace_editor",
        args: { command: "create", path: "/App.jsx" },
        state: "call",
      }}
    />
  );

  expect(container.querySelector(".bg-emerald-500")).toBeNull();
  expect(container.querySelector(".animate-spin")).toBeDefined();
});
