import styled from "styled-components";
import { Icons } from "../assets";

export const Sidebar = () => {
  return (
    <StyledSidebar>
      <IconWrapper>
        <Icons.Close />
      </IconWrapper>
      <ul>
        <li>SCIENCE</li>
        <li>GENERAL</li>
        <li>ENTERTAINMENT</li>
        <li>TECHNOLOGY</li>
        <li>BUSINESS</li>
        <li>HEALTH</li>
        <li>SPORTS</li>
      </ul>
    </StyledSidebar>
  );
};

const StyledSidebar = styled.aside`
  width: 100%;
  height: 100vh;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 105px;
  padding: 20px;
`;
const IconWrapper = styled.div`
  width: 100%;
  text-align: end;
`;
