import { useState } from "react";
import { Outlet } from "react-router-dom";
import styled from "styled-components";
import { FiMenu } from "react-icons/fi";
import AgentSidebar from "./AgentSidebar";

const LayoutContainer = styled.div`
  min-height: 100vh;
  display: flex;
  background: #f7f8f6;
`;

const MainArea = styled.main`
  flex: 1;
  min-width: 0;
  min-height: 100vh;
`;

const Topbar = styled.header`
  height: 72px;
  padding: 0 35px;
  background: #fff;
  border-bottom: 1px solid #eaece8;
  display: flex;
  align-items: center;
  gap: 18px;

  @media (max-width: 600px) {
    padding: 0 18px;
  }
`;

const MenuButton = styled.button`
  display: none;
  border: none;
  background: transparent;
  color: #173c32;
  font-size: 23px;
  cursor: pointer;

  @media (max-width: 900px) {
    display: flex;
    align-items: center;
  }
`;

const TopbarTitle = styled.h2`
  color: #173c32;
  font-size: 17px;
  font-weight: 600;
  margin: 0;
`;

const Content = styled.div`
  padding: 35px;

  @media (max-width: 600px) {
    padding: 22px 16px;
  }
`;

const Overlay = styled.div`
  display: none;

  @media (max-width: 900px) {
    display: ${({ $open }) => ($open ? "block" : "none")};
    position: fixed;
    inset: 0;
    z-index: 1000;
    background: rgba(0, 0, 0, 0.45);
  }
`;

const AgentLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <LayoutContainer>
      <AgentSidebar open={sidebarOpen} onClose={closeSidebar} />

      <Overlay $open={sidebarOpen} onClick={closeSidebar} />

      <MainArea>
        <Topbar>
          <MenuButton
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <FiMenu />
          </MenuButton>

          <TopbarTitle>Agent Dashboard</TopbarTitle>
        </Topbar>

        <Content>
          <Outlet />
        </Content>
      </MainArea>
    </LayoutContainer>
  );
};

export default AgentLayout;
