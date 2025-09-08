import styled from "styled-components";
import { Card } from "../components/UI/card/Card";

export const Main = () => {
  return (
    <StyledMainWrapper>
      <StyledMainInnerWrapper>
        <p>News for 15.06.2023</p>
        <CardsContainer>
          <Card />
        </CardsContainer>
      </StyledMainInnerWrapper>
    </StyledMainWrapper>
  );
};

const StyledMainWrapper = styled.main`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
`;
const StyledMainInnerWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: start;
  gap: 11px;
`;
const CardsContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`;
