import { ApolloServer } from "@apollo/server";
import { User } from "./user";


export const graphServer = new ApolloServer({
   typeDefs: `
            ${User.typeDefs}
            type Query {
               ${User.queries}
            }

            type Mutation {
               ${User.mutations}
            }
        `,
    resolvers: {
      Query: {
        ...User.resolvers.queries,
      },
      Mutation: {
        ...User.resolvers.mutations,
      },
    },
});
