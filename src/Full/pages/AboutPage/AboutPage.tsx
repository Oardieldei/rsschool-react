import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about__wrapper">
      <p className="about__text">
        Hi. My name is Alik, and I’m finally learning React! You are too, right? Let’s achieve
        success together. Seeing the accomplishments of others is a great motivator to try harder
        and aim for more. I wish you the best of luck. By the way, here’s the link to the course:{' '}
        <a
          href="https://rs.school/courses/reactjs"
          target="_blank"
          rel="noopener noreferrer"
          className="about__link"
        >
          link
        </a>
        !
      </p>
    </div>
  );
};

export default AboutPage;
