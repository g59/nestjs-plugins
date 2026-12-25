import assert from "node:assert/strict";
import { beforeEach, describe, it, mock } from "node:test";
import { Test, TestingModule } from "@nestjs/testing";
import { toGlobalId } from "graphql-relay";
import { RecipesService } from "../recipes/recipes.service";
import { NodeResolver } from "./node.resolver";

describe("NodeResolver", () => {
  const validId = "01234567-89ab-4def-8123-456789abcdef";
  let findById: ReturnType<typeof mock.fn<(id: string) => Promise<unknown>>>;
  let resolver: NodeResolver;

  beforeEach(async () => {
    findById = mock.fn(async (id: string) => ({ id, title: "Soup" }));
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NodeResolver,
        { provide: RecipesService, useValue: { findById } },
      ],
    }).compile();

    resolver = module.get<NodeResolver>(NodeResolver);
  });

  it("should be defined", () => assert.ok(resolver));

  it("returns null for an invalid UUID without calling RecipesService", async () => {
    const result = await resolver.node(toGlobalId("Recipe", "not-a-uuid"));
    assert.equal(result, null);
    assert.equal(findById.mock.callCount(), 0);
  });

  it("returns the recipe for a valid Recipe global ID", async () => {
    const result = await resolver.node(toGlobalId("Recipe", validId));
    assert.deepEqual(result, { id: validId, title: "Soup" });
    assert.equal(findById.mock.callCount(), 1);
    assert.deepEqual(findById.mock.calls[0].arguments, [validId]);
  });

  it("returns null for an unknown type without calling RecipesService", async () => {
    const result = await resolver.node(toGlobalId("Other", validId));
    assert.equal(result, null);
    assert.equal(findById.mock.callCount(), 0);
  });
});
