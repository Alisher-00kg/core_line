import styled from "styled-components";
import React from "react";
import { Icons } from "../assets";

export const Footer: React.FC = () => {
  return (
    <StyledFooter>
      <StyledSection>
        {["Log In", "About Us", "Publishers", "Sitemap"].map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </StyledSection>
      <CenterBlock>
        <p>Powered by</p>
        <Icons.NewsApi />
      </CenterBlock>
      <p>© 2023 Besider. Inspired by Insider</p>
    </StyledFooter>
  );
};

const StyledFooter = styled.footer`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24.27px;
  margin-top: 9px;
  font-size: 12px;
`;

const CenterBlock = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8.29px;
`;

const StyledSection = styled.section`
  width: fit-content;
  display: flex;
  align-items: center;
  gap: 20px;
`;
