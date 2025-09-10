import styled from "styled-components";
import { useAppSelector } from "../hooks/hooks";
import { Article } from "../types/news";
import { Card } from "../components/UI/card/Card";

export const Main: React.FC = () => {
  const { articles } = useAppSelector((state) => state.news);

  const groupedByDate: Record<string, Article[]> = articles.reduce(
    (acc, item) => {
      const date = new Date(item.pub_date).toLocaleDateString("en-GB");
      if (!acc[date]) acc[date] = [];
      acc[date].push(item);
      return acc;
    },
    {}
  );

  const sortedDates = Object.keys(groupedByDate).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  );

  return (
    <StyledMainWrapper>
      {sortedDates.map((date) => (
        <StyledMainInnerWrapper key={date}>
          <StyledDateNewsTitle>News for {date}</StyledDateNewsTitle>
          <CardsContainer>
            {groupedByDate[date].map((article, index) => (
              <Card
                key={article._id}
                article={article}
                isLast={index === groupedByDate[date].length - 1}
              />
            ))}
          </CardsContainer>
        </StyledMainInnerWrapper>
      ))}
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
  padding: 0px 20px;
`;

const CardsContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`;

const StyledDateNewsTitle = styled.p`
  font-size: 22px;
  font-weight: 600;
  width: 100%;
  text-align: start;
`;
