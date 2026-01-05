import { Page, PixElement } from "./types";

export function generateReactPdfCode(pages: Page[]): string {
    const imports = `import React from 'react';
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#ffffff',
    position: 'relative',
  },
});
`;

    const componentBody = pages.map((page, pageIndex) => {
        const elementsCode = page.elements.map(el => {
            const commonStyle = `
        position: 'absolute',
        top: ${el.y},
        left: ${el.x},
        width: ${el.width},
        height: ${el.height},
        transform: 'rotate(${el.rotation || 0}deg)',`;

            switch (el.type) {
                case "text":
                    return `
        <Text style={{
          ${commonStyle}
          fontSize: ${el.fontSize},
          fontFamily: '${el.fontFamily}',
          color: '${el.color}',
          fontWeight: '${el.fontWeight || 'normal'}',
          fontStyle: '${el.fontStyle || 'normal'}',
          textDecoration: '${el.textDecoration || 'none'}',
          textAlign: '${el.textAlign || 'left'}',
        }}>
          ${el.content}
        </Text>`;

                case "box":
                    return `
        <View style={{
          ${commonStyle}
          backgroundColor: '${el.backgroundColor}',
          borderColor: '${el.borderColor}',
          borderWidth: ${el.borderWidth},
          borderStyle: 'solid',
          borderRadius: ${el.borderRadius},
        }} />`;

                case "image":
                    return `
        <Image 
          src="${el.src}"
          style={{
            ${commonStyle}
            opacity: ${el.opacity || 1},
            objectFit: '${el.objectFit || 'cover'}',
            borderRadius: ${el.borderRadius || 0},
          }} 
        />`;

                default:
                    return "";
            }
        }).join("\n");

        return `
    <Page size="A4" style={styles.page}>
${elementsCode}
    </Page>`;
    }).join("\n");

    return `${imports}

export const MyDocument = () => (
  <Document>
${componentBody}
  </Document>
);
`;
}
