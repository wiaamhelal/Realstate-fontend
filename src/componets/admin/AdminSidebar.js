import styled from "styled-components";
import { NavLink, Link } from "react-router-dom";
import {
  FiGrid,
  FiHome,
  FiClock,
  FiArrowLeft,
  FiX,
  FiUsers,
  FiBriefcase,
} from "react-icons/fi";

const SidebarContainer = styled.aside`
  width: 260px;
  min-height: 100vh;
  background: #173c32;
  color: #fff;
  display: flex;
  flex-direction: column;
  padding: 30px 18px;
  flex-shrink: 0;

  @media (max-width: 900px) {
    position: fixed;
    z-index: 1001;
    top: 0;
    left: ${({ $open }) => ($open ? "0" : "-280px")};
    height: 100vh;
    transition: left 0.3s ease;
    box-shadow: ${({ $open }) =>
      $open ? "8px 0 30px rgba(0,0,0,0.2)" : "none"};
  }
`;

const SidebarHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px 35px;
`;

const Logo = styled(Link)`
  color: #fff;
  font-size: 29px;
  font-weight: 700;
  text-decoration: none;
  letter-spacing: -1.5px;

  span {
    color: #b89564;
  }
`;

const CloseButton = styled.button`
  display: none;
  border: none;
  background: transparent;
  color: #fff;
  font-size: 22px;
  cursor: pointer;

  @media (max-width: 900px) {
    display: flex;
  }
`;

const SectionLabel = styled.p`
  color: rgba(255, 255, 255, 0.45);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  padding: 0 13px;
  margin: 0 0 15px;
`;

const Navigation = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

const SidebarLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 13px 14px;
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;

  svg {
    font-size: 18px;
    flex-shrink: 0;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
  }

  &.active {
    background: rgba(184, 149, 100, 0.16);
    color: #d8b77e;
    font-weight: 600;
  }
`;

const SidebarFooter = styled.div`
  margin-top: auto;
  padding: 20px 12px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
`;

const WebsiteLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  font-size: 13px;
  transition: color 0.2s;

  &:hover {
    color: #d8b77e;
  }

  svg {
    font-size: 17px;
  }
`;

const AdminSidebar = ({ open, onClose }) => {
  return (
    <SidebarContainer $open={open}>
      <SidebarHeader>
        <Logo to="/">
          estate<span>.</span>
        </Logo>

        <CloseButton onClick={onClose} aria-label="Close sidebar">
          <FiX />
        </CloseButton>
      </SidebarHeader>

      <SectionLabel>Management</SectionLabel>

      <Navigation aria-label="Admin navigation">
        <SidebarLink to="/admin" end onClick={onClose}>
          <FiGrid />
          Dashboard
        </SidebarLink>

        <SidebarLink to="/admin/properties" onClick={onClose}>
          <FiHome />
          Properties
        </SidebarLink>

        <SidebarLink to="/admin/pending-approvals" onClick={onClose}>
          <FiClock />
          Pending Approvals
        </SidebarLink>
        <SidebarLink to="/admin/users" onClick={onClose}>
          <FiUsers />
          <span>Users</span>
        </SidebarLink>
        <SidebarLink to="/admin/agents" onClick={onClose}>
          <FiBriefcase />
          <span>Agents</span>
        </SidebarLink>
      </Navigation>

      <SidebarFooter>
        <WebsiteLink to="/">
          <FiArrowLeft />
          Back to Website
        </WebsiteLink>
      </SidebarFooter>
    </SidebarContainer>
  );
};

export default AdminSidebar;
