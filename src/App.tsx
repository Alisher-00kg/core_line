import styled, { keyframes } from "styled-components";
import { Sidebar } from "./layout/Sidebar";
import { useEffect, useState } from "react";
import { getNews } from "./store/thunks/newsThunk";
import { Header } from "./layout/Header";
import { Main } from "./layout/Main";
import { Footer } from "./layout/Footer";
import { useAppDispatch, useAppSelector } from "./hooks/hooks";
import { Icons } from "./assets";

const App: React.FC = () => {
  const [openSidebar, setOpenSidebar] = useState<boolean>(false);
  const { loading } = useAppSelector((state) => state.news);
  const dispatch = useAppDispatch();

  useEffect(() => {
    document.body.style.overflow = openSidebar ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [openSidebar]);

  useEffect(() => {
    const date = new Date();
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    dispatch(getNews({ year, month: 1 }));
  }, [dispatch]);

  useEffect(() => {
    const interval = setInterval(() => {
      const date = new Date();
      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      dispatch(getNews({ year, month: 1 }));
    }, 300000);
    return () => clearInterval(interval);
  }, [dispatch]);

  return (
    <Wrapper>
      {openSidebar ? (
        <Sidebar open={openSidebar} onClose={() => setOpenSidebar(false)} />
      ) : (
        <>
          <StyledInnerWrapper>
            <Header onOpen={() => setOpenSidebar(true)} />
            <Main />
            {loading && (
              <StyledLoadingWrapper>
                <Icons.Loading />
              </StyledLoadingWrapper>
            )}
          </StyledInnerWrapper>
          <Footer />
        </>
      )}
    </Wrapper>
  );
};

export default App;

const Wrapper = styled.div`
  width: 100%;
  min-height: 98vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
`;

const StyledInnerWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 11px;
`;

const rotate = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const StyledLoadingWrapper = styled.div`
  width: 100%;
  padding-top: 38px;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    animation: ${rotate} 2s linear infinite;
  }
`;
