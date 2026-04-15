import {useState} from 'react';
function ShowHide() {
    const [show, setShow] = useState(true);
    return (

        <div>
        {show && <p>Content to show/hide</p>}
        <button onClick={() => setShow(!show)}>
            Show/Hide
        </button>
        </div>
    );
}
export default ShowHide;
