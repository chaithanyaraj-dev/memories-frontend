import styled, { keyframes } from "styled-components";

/* Heart pop animation */
const heartPop = keyframes`
  0% { transform: scale(0); opacity: 0; }
  50% { transform: scale(1.3); opacity: 1; }
  100% { transform: scale(1); opacity: 0; }
`;

/* Entire Post Card */
export const CardBox = styled.div`
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-4px);
  }
`;

/* Post Image */
export const Media = styled.img`
  width: 100%;
  height: 240px;
  object-fit: cover;
  cursor: pointer;
`;

/* Tag (top-left) */
export const Overlay2 = styled.div`
  position: absolute;
  top: 12px;
  left: 12px;

  background: rgba(0,0,0,0.6);
  color: white;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
`;

/* Title + Message Box */
export const ContentBox = styled.div`
  padding: 15px;

  h2 {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
  }

  p {
    margin-top: 6px;
    font-size: 14px;
  }
`;

/* Action Buttons */
export const ActionButtons = styled.div`
  padding: 12px;
  display: flex;
  justify-content: space-between;

  button {
    padding: 6px 12px;
    font-size: 12px;
    border: none;
    border-radius: 6px;
    background: #e8e8e8;
    cursor: pointer;
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.7;
    }
  }
`;

/* Heart animation on double tap */
export const HeartOverlay = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 70px;
  opacity: 0;
  animation: ${heartPop} 0.6s ease-out forwards;
  pointer-events: none;
`;