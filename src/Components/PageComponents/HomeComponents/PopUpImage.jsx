import React from "react";

const PopupImage = ({ src, onClose }) => {
  return (
    <div style={styles.overlay}>
      <div style={styles.popup}>
        <button onClick={onClose} style={styles.closeBtn}>✕</button>
        <img src={src} alt="Popup" style={styles.image} />
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    display: "flex", justifyContent: "center", alignItems: "center",
    zIndex: 1000,
  },
  popup: {
    position: "relative", 
    background: "#fff",
    padding: "10px",
    borderRadius: "12px",
    textAlign: "center",
    maxWidth: "90%",
    maxHeight: "90%",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "auto",
    borderRadius: "10px",
  },
  closeBtn: {
      borderRadius: "5px",    
    padding: "7px",
    position: "absolute",
    top: "0px",
    right: "1px",
    background: "white",
    border: "none",
    fontSize: "20px",
    fontWeight: "bold",
    cursor: "pointer",
    color: "#333",
  },
};

export default PopupImage;
