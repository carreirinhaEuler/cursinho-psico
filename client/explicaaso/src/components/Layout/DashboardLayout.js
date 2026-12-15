// src/components/Layout/DashboardLayout.js
import React from 'react';
import styled from 'styled-components';
import { theme } from '../../styles/theme';

const Page = styled.div`
  width: 100%;
  min-height: 100vh;
  background-color: ${theme.colors.background};
  font-family: ${theme.fonts.body};
  color: ${theme.colors.text};
  padding: ${theme.spacing.xl} ${theme.spacing.md};
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Content = styled.div`
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: ${theme.spacing.md};
`;

const Title = styled.h1`
  color: ${theme.colors.primary};
  font-family: ${theme.fonts.title};
  font-size: ${({ $isMobile }) => ($isMobile ? '1.8rem' : '2.2rem')};
  margin: 0;
`;

const Subtitle = styled.p`
  color: ${theme.colors.textMuted};
  margin: 0;
  font-size: 0.95rem;
`;

const Nav = styled.nav`
  display: flex;
  gap: ${theme.spacing.sm};
  flex-wrap: wrap;
`;

const NavButton = styled.button`
  padding: 0.6rem 1.2rem;
  border-radius: ${theme.radii.md};
  border: 1px solid ${theme.colors.primary};
  background: ${({ $active }) => ($active ? theme.colors.primary : theme.colors.surface)};
  color: ${({ $active }) => ($active ? '#fff' : theme.colors.primary)};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${({ $active }) => ($active ? theme.colors.primaryDark : theme.colors.beige)};
  }
`;

export default function DashboardLayout({
  title,
  subtitle,
  navItems = [],
  activeNav,
  onNavChange,
  isMobile,
  children,
}) {
  return (
    <Page>
      <Content>
        <Header>
          <div>
            <Title $isMobile={isMobile}>{title}</Title>
            {subtitle && <Subtitle>{subtitle}</Subtitle>}
          </div>

          {navItems.length > 0 && (
            <Nav>
              {navItems.map((item) => (
                <NavButton
                  key={item.key}
                  $active={activeNav === item.key}
                  onClick={() => onNavChange?.(item.key)}
                >
                  {item.label}
                </NavButton>
              ))}
            </Nav>
          )}
        </Header>

        {children}
      </Content>
    </Page>
  );
}