import styled from "styled-components";
import { MainCardImage } from "../../../assets";

export const Card = () => {
  return (
    <StyledCard>
      <CardTitle>CNN</CardTitle>
      <InnerWrapper>
        <CardImage src={MainCardImage} alt="" />
        <StyledDescription>
          <InnerText>
            Why TikTok is taking months to delete personal US user data from
            servers outside its Project Texas firewalls, even as its political
            standing sours
          </InnerText>
          <StyledDate>Feb 26, 2023, 16.32 PM</StyledDate>
        </StyledDescription>
      </InnerWrapper>
    </StyledCard>
  );
};

const StyledCard = styled.div`
  width: 320px;
  height: 176px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
`;

const CardTitle = styled.p`
  color: #096ffa;
  font-size: 14px;
  text-transform: uppercase;
  text-align: center;
  font-weight: 900;
`;

const CardImage = styled.img`
  width: 99px;
  height: 74px;
  object-fit: cover;
`;
const InnerWrapper = styled.div`
  width: 100%;
  height: 110px;
  display: flex;
  align-items: start;
  gap: 12px;
`;
const InnerText = styled.p`
  line-height: 22px;
  display: -webkit-box;
  -webkit-line-clamp: 5;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`;
const StyledDate = styled.span`
  color: #6d787a;
  font-size: 14px;
`;
const StyledDescription = styled.div`
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 8px;
`;
