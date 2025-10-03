import { graphql } from 'gql.tada';

const query = graphql(`
  query hello {
    hello {
        hello
    }
  }
`);