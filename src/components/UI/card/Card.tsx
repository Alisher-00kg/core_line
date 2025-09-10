import styled from "styled-components";
import { Article } from "../../../types/news";
import { MainCardImage } from "../../../assets";

interface CardProps {
  article: Article;
  isLast: boolean;
}
interface StyledCardProps {
  $isLast?: boolean;
}

export const Card: React.FC<CardProps> = ({ article, isLast }) => {
  return (
    <StyledCard
      $isLast={isLast}
      onClick={() => window.open(article.web_url, "_blank")}
    >
      <CardTitle>{article.source}</CardTitle>
      <InnerWrapper>
        {article.multimedia?.[0] ? (
          <CardImage
            src={`https://www.nytimes.com/${article.multimedia[0].url}`}
            alt=""
          />
        ) : (
          <CardImage src={MainCardImage} alt="No image" />
        )}
        <StyledDescription>
          <InnerText>{article.abstract}</InnerText>
          <StyledDate>{new Date(article.pub_date).toLocaleString()}</StyledDate>
        </StyledDescription>
      </InnerWrapper>
    </StyledCard>
  );
};

const StyledCard = styled.div<StyledCardProps>`
  width: 320px;
  height: 176px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  &:hover {
    cursor: pointer;
  }
  border-bottom: ${({ $isLast }) => ($isLast ? "none" : "1px solid  #d9d9d9")};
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
