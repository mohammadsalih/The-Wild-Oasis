import { Outlet } from "react-router-dom";
import styled from "styled-components";
import SideBar from "./SideBar";
import Header from "./Header";

function AppLayout() {
  return (
    <StyledAppLayout>
      <SideBar />

      <Header />

      <Main>
        <Outlet />
      </Main>
    </StyledAppLayout>
  );
}

export default AppLayout;

const StyledAppLayout = styled.div`
  display: grid;
  grid-template-columns: 24rem auto;
  grid-template-rows: 6rem auto;

  width: 100dvw;
  height: 100dvh;
`;

const Main = styled.div`
  padding: 2rem;
  background-color: var(--color-grey-50);
`;
