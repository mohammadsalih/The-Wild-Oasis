import styled, { css } from "styled-components";

const type = {
  horizontal: css`
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  `,

  vertical: css`
    flex-direction: column;
    gap: 1.6rem;
  `,
};

const Row = styled.div`
  display: flex;

  ${(props) => type[props.type] || type.vertical}
`;

export default Row;
