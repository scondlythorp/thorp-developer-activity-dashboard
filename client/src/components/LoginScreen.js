import React from 'react';
import styled from 'styled-components/macro';
import { theme, mixins, Main } from '../styles';
const { colors, fontSizes } = theme;

const LOGIN_URI =
  process.env.REACT_APP_LOGIN_URI ||
  (process.env.NODE_ENV !== 'production' ? 'http://localhost:8888/login' : '/login');

const Login = styled(Main)`
  ${mixins.flexCenter};
  flex-direction: column;
  min-height: 100vh;
  text-align: center;
  h1 {
    font-size: ${fontSizes.xxl};
    margin-bottom: 12px;
  }
  p {
    color: ${colors.lightGrey};
    max-width: 480px;
    margin: 0 auto 12px;
  }
`;
const LoginButton = styled.a`
  display: inline-block;
  background-color: ${colors.green};
  color: ${colors.white};
  border-radius: 30px;
  padding: 17px 35px;
  margin: 20px 0 70px;
  min-width: 160px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  text-align: center;
  &:hover,
  &:focus {
    background-color: ${colors.offGreen};
  }
`;

const LoginScreen = () => (
  <Login>
    <h1>Thorp Developer Activity Dashboard</h1>
    <p>Connect your Spotify account to visualize top tracks, artists, audio features, and playlists.</p>
    <LoginButton href={LOGIN_URI}>Log in to Spotify</LoginButton>
  </Login>
);

export default LoginScreen;
