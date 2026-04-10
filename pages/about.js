import Link from 'next/link';
import { Card } from 'react-bootstrap';
import BookDetails from '@/components/BookDetails';
import PageHeader from '@/components/PageHeader';

export default function About(props) {
  return (
    <>
      <PageHeader text="About the Developer: Mengling Zhang" />
      <p>
        Hi! I'm Mengling Zhang, a student at Seneca College studying computer programming & analysis. 
        I'm passionate about web development and learning new technologies like React and Next.js.
      </p>
      <p>
        One of my favorite books is "The Fault in Our Stars" by John Green. It's a beautiful 
        and heartfelt story about two teenagers with cancer who fall in love. The book explores 
        themes of life, death, love, and finding meaning in our limited time. It's both funny 
        and deeply moving.
      </p>
      <BookDetails book={props.book} workId="OL16444438W" showFavouriteBtn={false} />
    </>
  );
}

export async function getStaticProps() {
  const response = await fetch('https://openlibrary.org/works/OL16444438W.json');
  const data = await response.json();
  
  return {
    props: {
      book: data
    }
  };
}