import React, { useState } from 'react';
import { Button, Spinner } from 'react-bootstrap';
import { BoxArrowUpRight, Copy, Trash } from 'react-bootstrap-icons';
import ButtonWithTooltipAndPopup from '../ButtonWithTooltipAndPopup';
import { deleteImage } from '../../lib/api';

function ImageRow({ image, sendAlert, fetchImages }) {

    const [deleteDisabled, setDeleteDisabled] = useState(false);

    // convert the timestamp to local timezone and format it
    const formatDate = (timestamp) => {
        if (!timestamp) return 'N/A'; // Handle missing timestamps

        const dateObj = new Date(timestamp); // convert to JavaScript Date object
        return dateObj.toLocaleString([], {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true // use AM/PM
        });
    };

    // open a link in a new window
    const openNewTab = (link) => {
        window.open(link, "_blank");
    }

    // copy link to clipboard
    const copyToClipboard = (link) => {
        navigator.clipboard.writeText(link);
    }

    // Perform a POST request to delete the image
    const handleDelete = (imageLink) => {
        setDeleteDisabled(true);    // disable delete button so it can't be pressed again
        deleteImage(imageLink)
            .then((response) => {
                if (response.ok) {
                    sendAlert('Image deleted successfully!', true);
                } else {
                    sendAlert('Failed to delete image!', false);
                }
                fetchImages();     // refresh the image table
                setDeleteDisabled(false);
            })
            .catch((error) => {
                sendAlert(`Failed to delete image! ${error}`, false);
                fetchImages();     // refresh the image table
                setDeleteDisabled(false);
            });
    };

    return (
        <tr>
            <td>{formatDate(image.timestamp)}</td>
            <td>{image.filename}</td>
            <td>
                <ButtonWithTooltipAndPopup
                    image={<BoxArrowUpRight />}
                    hint="Show Image"
                    onClick={() => openNewTab(image.link)}
                />
                <ButtonWithTooltipAndPopup
                    image={<Copy />}
                    hint="Copy Link"
                    onClick={() => copyToClipboard(image.link)}
                    popupText="Copied!"
                />
                <Button
                    variant="outline-danger"
                    size="sm"
                    disabled={deleteDisabled}
                    onClick={() => handleDelete(image.link)}>
                    { deleteDisabled ? (<Spinner animation="border" size="sm" />) : (<Trash />)}
                </Button>
            </td>
        </tr>
    );
}

export default ImageRow;
