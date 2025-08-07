import { ApolloServer } from "@apollo/server";


export const graphServer = new ApolloServer({
  typeDefs :  `
    type Query {
        hello: String
    }
  `,
  resolvers : {
    Query: {
        hello: () => "Hey there I'm a GraphQL server"
    }
  },
});