// * WEB422 – Assignment 03
// *
// * I declare that this assignment is my own work in accordance with Seneca's
// * Academic Integrity Policy:
// * 
// * https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
// * 
// * Name: Mengling Zhang Student ID: 117654244  Date: April 10, 2026
// Vercel App (Deployed) Link: https://assignment3-one-ruby.vercel.app


import { useForm } from 'react-hook-form';
import { useRouter } from 'next/router';
import { Form, Button, Row, Col } from 'react-bootstrap';
import PageHeader from '@/components/PageHeader';
import App from './_app';

export default function Home() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    router.push({
      pathname: '/books',
      query: Object.fromEntries(Object.entries(data).filter(([key, value]) => value !== ''))
    });
  };

  return (
    <>
      <PageHeader 
        text="Search for Books" 
        subtext="Browse the extensive collection of books available on openlibrary.org." 
      />
      
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row className="mb-3">
          <Col md={12}>
            <Form.Group>
              <Form.Label>Author</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter author"
                {...register('author', { required: 'Author is required' })}
                className={errors.author ? 'is-invalid' : ''}
              />
              {errors.author && (
                <div className="invalid-feedback">{errors.author.message}</div>
              )}
            </Form.Group>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col md={6}>
            <Form.Group>
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter title"
                {...register('title')}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label>Subject (contains)</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter subject keyword"
                {...register('subject')}
              />
            </Form.Group>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col md={6}>
            <Form.Group>
              <Form.Label>Language Code</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter language code (e.g. eng)"
                {...register('language')}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label>First Published (Year)</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter published year"
                {...register('first_publish_year')}
              />
            </Form.Group>
          </Col>
        </Row>

        <Button variant="primary" type="submit" className="w-100">
          Search
        </Button>
      </Form>
    </>
  );
}