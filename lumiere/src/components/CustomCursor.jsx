import React from 'react';
export default React.memo(function CustomCursor({ dotRef, ringRef }) {
    return (
        <>
            <div ref={dotRef} className="cursor-dot hidden md:block" />
            <div ref={ringRef} className="cursor-ring hidden md:block" />
        </>
    );
});