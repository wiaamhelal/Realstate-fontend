import styled from "styled-components";

const DashboardContainer = styled.div`
  min-height: 100vh;
  padding: 40px;
  background: #f7f8f6;
`;

const AdminDashboard = () => {
  return (
    <DashboardContainer>
      <h1>Admin Dashboard</h1>
      <p>Welcome to your administration panel.</p>
    </DashboardContainer>
  );
};

export default AdminDashboard;
