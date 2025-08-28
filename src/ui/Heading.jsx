import styled, { css } from "styled-components";

const type = {
  h1: css`
    font-size: 4rem;
    font-weight: 600;
  `,
  h2: css`
    font-size: 3rem;
    font-weight: 600;
  `,
  h3: css`
    font-size: 2rem;
    font-weight: 500;
  `,
};

const Heading = styled.h1`
  ${(props) => type[props.as] || type.h1}

  color: var(--color-grey-700);
`;

export default Heading;
