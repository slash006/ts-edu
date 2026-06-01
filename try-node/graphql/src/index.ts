import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import express from 'express';
import http from 'http';
import cors from 'cors';
import pkg from 'body-parser';

const { json } = pkg;

interface User {
    id: string;
    username: string;
    email: string;
    role: string;
}

const users: User[] = [
    { id: '1', username: 'admin', email: 'admin@example.com', role: 'ADMIN' },
    { id: '2', username: 'jan_kowalski', email: 'jan@wp.pl', role: 'USER' }
];

const typeDefs = `#graphql
  type User {
    id: ID!
    username: String!
    email: String!
    role: String!
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
    me: User
  }

  type Mutation {
    createUser(username: String!, email: String!): User!
    deleteUser(id: ID!): Boolean
  }
`;

const resolvers = {
    Query: {
        users: () => users,
        user: (_: any, args: { id: string }) => users.find(u => u.id === args.id),
        me: () => users[0],
    },
    Mutation: {
        createUser: (_: any, { username, email }: { username: string; email: string }) => {
            const newUser: User = {
                id: String(users.length + 1),
                username,
                email,
                role: 'USER'
            };
            users.push(newUser);
            return newUser;
        },
        deleteUser: (_: any, { id }: { id: string }) => {
            const index = users.findIndex(u => u.id === id);
            if (index === -1) return false;
            users.splice(index, 1);
            return true;
        }
    }
};

const app = express();
const httpServer = http.createServer(app);

const server = new ApolloServer({
    typeDefs,
    resolvers,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
});

async function start() {
    await server.start();

    app.use(
        '/graphql',
        cors<cors.CorsRequest>(),
        json(),
        expressMiddleware(server)
    );

    await new Promise<void>((resolve) => httpServer.listen({ port: 4000 }, resolve));
    console.log(`🚀 Server: http://localhost:4000/graphql`);
}

start();