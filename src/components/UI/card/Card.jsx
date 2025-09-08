import styled from "styled-components";
import { MainCardImage } from "../../../assets";

export const Card = () => {
  return (
    <StyledCard>
      <CardTitle>CNN</CardTitle>
      <div>
        <CardImage src={MainCardImage} alt="" />
        <p>
          Why TikTok is taking months to delete personal US user data from
          servers outside its Project Texas firewalls, even as its political
          standing sours
        </p>
      </div>
      <span>Feb 26, 2023, 16.32 PM</span>
    </StyledCard>
  );
};
const CardTitle = styled.p`
  color: #096ffa;
  font-size: 14px;
  text-transform: uppercase;
`;
const StyledCard = styled.div`
  width: 320px;
  height: 176px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
`;
const CardImage = styled.img`
  width: 99px;
  height: 74px;
  object-fit: cover;
`;
