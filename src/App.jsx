import styled from "styled-components";
import { Sidebar } from "./layout/Sidebar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getNews } from "./store/thunks/newsThunk";
import { Header } from "./layout/Header";
import { Main } from "./layout/Main";
import { Footer } from "./layout/Footer";

const App = () => {
  const [openSidebar, setOpenSidebar] = useState(false);
  const { articles } = useSelector((state) => state.news);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getNews({ year: 2023, month: 1 }));
  }, [dispatch]);

  useEffect(() => {
    document.body.style.overflow = openSidebar ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [openSidebar]);

  return (
    <Wrapper>
      {openSidebar ? (
        <Sidebar open={openSidebar} onClose={() => setOpenSidebar(false)} />
      ) : (
        <>
          <Header onOpen={() => setOpenSidebar(true)} />
          <Main />
          <Footer />
        </>
      )}
    </Wrapper>
  );
};

export default App;
const Wrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 11px;
`;
