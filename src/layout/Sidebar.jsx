import styled, { keyframes } from "styled-components";
import { Icons } from "../assets";
import { IconButton } from "@mui/material";

export const Sidebar = ({ open, onClose }) => {
  return (
    <>
      {open && <Overlay onClick={onClose} />}
      <StyledSidebar open={open}>
        <IconWrapper>
          <IconButton onClick={onClose}>
            <Icons.Close />
          </IconButton>
        </IconWrapper>

        <StyledUlBlock>
          {[
            "SCIENCE",
            "GENERAL",
            "ENTERTAINMENT",
            "TECHNOLOGY",
            "BUSINESS",
            "HEALTH",
            "SPORTS",
          ].map((item) => (
            <ListStyled key={item}>{item}</ListStyled>
          ))}
        </StyledUlBlock>
      </StyledSidebar>
    </>
  );
};

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 999;
  animation: ${fadeIn} 0.3s ease;
`;

const StyledSidebar = styled.aside`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  max-width: 360px;
  height: 100vh;
  background-color: #fff;
  z-index: 1000;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 28px;

  transform: ${({ open }) => (open ? "translateX(0)" : "translateX(-100%)")};
  transition: transform 0.4s ease;
`;

const IconWrapper = styled.div`
  width: 100%;
  text-align: end;
`;

const StyledUlBlock = styled.ul`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 28px;
  list-style-type: none;
  padding: 0;
  margin: 0;
`;

const ListStyled = styled.li`
  font-size: 22px;
  font-weight: bold;
  letter-spacing: 4px;
`;
