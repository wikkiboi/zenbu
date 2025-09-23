import { useIsFetching } from "@tanstack/react-query";

export default function LoadingBar() {
  const isFetching = useIsFetching();
  return (
    <>
      {isFetching == 1 && (
        <div className="absolute w-full h-1 bg-accent animate-fadePulse"></div>
      )}
    </>
  );
}
