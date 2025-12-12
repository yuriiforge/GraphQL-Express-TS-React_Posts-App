import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Posts from './pages/Posts/Posts';
import Profile from './pages/Profile/Profile';
import 'bootstrap/dist/css/bootstrap.min.css';
import Signup from './pages/Signup/Signup';
import Signin from './pages/Signin/Signin';
import {
  ApolloClient,
  InMemoryCache,
  ApolloProvider,
  createHttpLink,
} from '@apollo/client';
import { setContext } from '@apollo/client/link/context';

const httpLink = createHttpLink({
  uri: 'http://localhost:4000/graphql',
});

const authLink = setContext((_, { headers }) => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
    },
  };
});

export const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

function App() {
  return (
    <div className="App">
      <Router>
        <ApolloProvider client={client}>
          <Routes>
            <Route path="/" element={<Signin />} />

            <Route path="/posts" element={<Posts />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/profile/:id" element={<Profile />} />
          </Routes>
        </ApolloProvider>
      </Router>
    </div>
  );
}

export default App;
