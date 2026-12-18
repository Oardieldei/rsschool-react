interface HomePageProps {
  searchText: string;
}

const HomePage = (props: HomePageProps) => {
  const { searchText } = props;

  return (
    <p>
      HomePage.
      {searchText && <span>Searched: {searchText}</span>}
    </p>
  );
};

export default HomePage;
