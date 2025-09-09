import { IconButton } from "@mui/material";
import { Icons } from "../assets";
import styled from "styled-components";

export const Header = ({ onOpen }) => {
  return (
    <StyledHeader>
      <IconButton onClick={onOpen}>
        <Icons.BurgerMenu />
      </IconButton>
      <StyledHeading>BESIDER</StyledHeading>
    </StyledHeader>
  );
};
const StyledHeader = styled.header`
  width: 100%;
  height: 72px;
  padding: 0px 20px;
  display: flex;
  align-items: center;
  gap: 83px;
  justify-content: start;
`;
const StyledHeading = styled.p`
  font-size: 24px;
  font-weight: bold;
  color: #000;
  letter-spacing: 4px;
`;
