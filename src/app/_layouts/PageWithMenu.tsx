import { Box, Flex } from "@mantine/core";
import type { ReactNode } from "react";
import { Navbar } from "./Navbar";

type Props = {
  children: ReactNode;
};

export const PageWithMenu = ({ children }: Props) => (
  <Flex direction={{ base: "column", sm: "row" }} gap="md">
    <Navbar mobileBar />
    <Box flex={1} miw={0}>
      {children}
    </Box>
  </Flex>
);
