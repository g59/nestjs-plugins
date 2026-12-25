import { Inject } from "@nestjs/common";
import { Args, ID, Query, Resolver } from "@nestjs/graphql";
import { fromGlobalId } from "graphql-relay";
import { Node } from "../node/node";
import { RecipesService } from "../recipes/recipes.service";

const UUID_PATTERN =
  /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/i;

@Resolver()
export class NodeResolver {
  constructor(
    @Inject(RecipesService) private readonly recipes: RecipesService,
  ) {}

  @Reflect.metadata("design:paramtypes", [String])
  @Query(() => Node, { nullable: true })
  async node(@Args({ name: "id", type: () => ID }) relayId: string) {
    const { id, type } = fromGlobalId(relayId);
    if (!UUID_PATTERN.test(id)) {
      return null;
    }
    switch (type) {
      case "Recipe":
        return this.recipes.findById(id);
      default:
        break;
    }
    return null;
  }
}
