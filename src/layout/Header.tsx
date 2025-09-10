import { IconButton } from "@mui/material";
import styled from "styled-components";
import React from "react";
import { Icons } from "../assets";

interface HeaderProps {
  onOpen: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpen }) => {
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
  border-bottom: 1px solid #d9d9d9;
  position: relative;
`;

const StyledHeading = styled.p`
  font-size: 24px;
  font-weight: bold;
  color: #000;
  letter-spacing: 4px;
  position: absolute;
  top: 20px;
  right: 30%;
`;
