import styled from "styled-components";

export const FormWrapper = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
`;

export const FormHeading = styled.h2`
  text-align: center;
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #333;
`;

export const InputField = styled.input`
  width: 100%;
  padding: 10px;
  margin: 8px 0;
  border: 1px solid #ccc;
  border-radius: 8px;
  outline: none;
  font-size: 14px;

  &:focus {
    border-color: #4a90e2;
    box-shadow: 0 0 4px rgba(74, 144, 226, 0.4);
  }
`;
export const TextArea = styled.textarea`
  width: 100%;
  padding: 10px;
  margin-bottom: 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
  min-height: 80px;
  resize: none;
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: #4c8bf5;
    box-shadow: 0 0 4px rgba(76, 139, 245, 0.3);
  }
`;

export const ButtonsRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
`;

export const SubmitButton = styled.button`
  background: #4c8bf5;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;

  &:hover {
    opacity: 0.9;
  }
`;

export const ClearButton = styled.button`
  background: #ddd;
  color: black;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;

  &:hover {
    opacity: 0.9;
  }
`;

