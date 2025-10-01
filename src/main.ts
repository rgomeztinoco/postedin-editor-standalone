import React from 'react';
import ReactDOM from 'react-dom/client';
import { FullEditor } from '@postedin/postedin-editor';
import './style.css';
import '@postedin/postedin-editor/styles.css';

const editor1 = document.querySelector<HTMLDivElement>('#editor-1');
const editor2 = document.querySelector<HTMLDivElement>('#editor-2');
const root1 = ReactDOM.createRoot(editor1!);
root1.render(React.createElement(FullEditor, null));
const root2 = ReactDOM.createRoot(editor2!);
root2.render(React.createElement(FullEditor, null));
