import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";

function useCreateCabin() {
  const queryClient = useQueryClient();

  const { isPending, mutate } = useMutation({
    mutationFn: (cabin) => createCabin(cabin),
    onSuccess: () => {
      // Invalidate and refetch
      toast.success("Cabin created!");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
    },
    onError: (error) => {
      toast.error(`cabin could not be created: ${error.message}`);
    },
  });

  return { isPending, mutate };
}

export default useCreateCabin;
