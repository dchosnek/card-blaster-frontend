import React, { useEffect, useState } from 'react';
import { Alert, Col, Container, Modal, ModalBody, ModalHeader, ModalTitle, Row, Table } from 'react-bootstrap';
import ImageRow from '../ImageRow/ImageRow';
import ImageUpload from '../ImageUpload';
import { listImages } from '../../lib/api';

function ImageTable({ show, setShow, sendAlert }) {

    const [imageList, setImageList] = useState([]);

    // change the state of the the visibility of the modal
    const handleClose = () => setShow(false);

    // function to retrieve a list of uploaded images from API
    const fetchImages = () => {
        listImages()
            .then((response) => {
                if (response.status === 200) {
                    return response.json();
                } else {
                    sendAlert('Error attempting to get list of images. Try refreshing your browser.', false);
                    return [];
                }
            })
            .then((mylist) => {
                setImageList(mylist);
            });
    };

    // load images from backend database, but only when the modal is shown
    useEffect(() => {
        if (show) {
            fetchImages();
        }
    }, [show]);

    return (
        <Modal size="xl" show={show} onHide={handleClose}>
            <ModalHeader closeButton>
                <ModalTitle>Your uploaded images</ModalTitle>
            </ModalHeader>
            <ModalBody>
                <Container>
                    <Row>
                        <Alert
                            variant="info"
                            show={!imageList.length}
                        >When building cards, any images you include in that card must have a <b>public</b> URL.
                            Card Blaster enables you to upload your images and provides you with a public URL for each
                            image. You can then use that public URL in the adaptive card designer.
                        </Alert>
                    </Row>
                    <Row className="align-items-center d-flex">
                        <Col className="text-wrap d-flex align-items-center">
                            <div><p>To upload images, use the button to the right. Images can be no larger than <b>10MB</b>.</p>
                                <p><b>Uploaded images will be publicly visible on the internet to anyone with the link! Do not upload confidential information!</b></p></div>
                        </Col>
                        <Col xs="auto" className="d-flex">
                            <ImageUpload sendAlert={sendAlert} fetchImages={fetchImages} />
                        </Col>
                    </Row>
                    <Row>
                        <Table striped hover className="mt-4" hidden={!imageList.length}>
                            <thead>
                                <tr>
                                    <th>Timestamp</th>
                                    <th>Filename</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {imageList.map((image, index) => {
                                    return (
                                        <ImageRow key={index} image={image} sendAlert={sendAlert} fetchImages={fetchImages} />
                                    )
                                })}
                            </tbody>
                        </Table>
                    </Row>
                </ Container>
            </ModalBody>
        </Modal>
    );
}

export default ImageTable;
