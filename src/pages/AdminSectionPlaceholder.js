import styled from "styled-components";

const Placeholder = styled.div`
  h1 {
    color: #173c32;
    font-size: 27px;
    margin: 0 0 10px;
  }

  p {
    color: #858b86;
    font-size: 14px;
  }
`;

const AdminSectionPlaceholder = ({ title, description }) => {
  return (
    <Placeholder>
      <h1>{title}</h1>
      <p>{description}</p>
    </Placeholder>
  );
};

export default AdminSectionPlaceholder;
