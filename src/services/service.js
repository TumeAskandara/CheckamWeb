import { BASE_URL } from "./endpoints.config";

export default async function Services(services, link, method, form, token) {
    let headers = {};
    let body;

    const url = BASE_URL[services] + link;

    console.log("API Url", url);

    if (form instanceof FormData) {
        headers = {
            Accept: 'application/json',
        };
        body = form;
    } else if (form) {
        headers = {
            'Accept': 'application/json',
            'Content-Type': 'application/json;charset=UTF-8',
        };
        body = JSON.stringify(form);
    }

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const requestConfig = {
        method: method,
        headers: headers,
        mode: "cors",
    };

    if (!['GET', 'DELETE', 'HEAD'].includes(method) && body) {
        requestConfig.body = body;
    }

    try {
        const resp = await fetch(url, requestConfig);

const contentType = resp.headers.get("content-type");

if (contentType.includes("application/json")) {
    const data = await resp.json();
    console.log('JSON Response:', data);
    return { status: resp.status, body: data };
} else if (contentType.includes("image") || contentType.includes("video") || contentType.includes("audio")) {
    const blob = await resp.blob();
    return { status: resp.status, body: URL.createObjectURL(blob) };
} else {
    const text = await resp.text();
    return { status: resp.status, body: text };
}

    } catch (error) {
        console.error('Fetch error:', error);
        return ApiResponse(500, { error: 'Internal Server Error' });
    }
}



function ApiResponse(status, data = {}) {
    return {
        status,
        body: data,
    };
}


// import { BASE_URL } from "./endpoints.config";

// export default async function Services(services, link, method, form, token) {
//     let headers = {};
//     let body;

//     const url = BASE_URL[services] + link;

//     console.log("API Request:", {
//         url,
//         method,
//         hasToken: !!token,
//         hasBody: !!form
//     });

//     if (form instanceof FormData) {
//         headers = {
//             Accept: 'application/json',
//         };
//         body = form;
//     } else if (form) {
//         headers = {
//             'Accept': 'application/json',
//             'Content-Type': 'application/json;charset=UTF-8',
//         };
//         body = JSON.stringify(form);
//     } else {
//         headers = {
//             'Accept': 'application/json',
//             'Content-Type': 'application/json;charset=UTF-8',
//         };
//     }

//     if (token) {
//         headers.Authorization = `Bearer ${token}`;
//     }

//     const requestConfig = {
//         method: method,
//         headers: headers,
//         mode: "cors",
//     };

//     if (method !== 'GET' && method !== 'HEAD' && body) {
//         requestConfig.body = body;
//     }

//     try {
//         console.log("Making fetch request with config:", {
//             url,
//             method: requestConfig.method,
//             headers: JSON.stringify(requestConfig.headers)
//         });
        
//         const resp = await fetch(url, requestConfig);
        
//         console.log("Received response with status:", resp.status);
        
//         const contentType = resp.headers.get("content-type");
//         console.log("Content-Type:", contentType);

//         if (contentType && contentType.includes("application/json")) {
//             const data = await resp.json();
//             console.log('Response data:', data);
//             return { status: resp.status, body: data };
//         } else if (contentType && (contentType.includes("image") || contentType.includes("video") || contentType.includes("audio"))) {
//             const blob = await resp.blob();
//             return { status: resp.status, body: URL.createObjectURL(blob) };
//         } else {
//             const text = await resp.text();
//             console.log('Response text:', text);
//             try {
//                 // Try to parse as JSON anyway in case Content-Type is wrong
//                 const possibleJson = JSON.parse(text);
//                 return { status: resp.status, body: possibleJson };
//             } catch (e) {
//                 return { status: resp.status, body: text };
//             }
//         }
//     } catch (error) {
//         console.error('Fetch error:', error);
//         return {
//             status: 500,
//             body: { error: error.message || 'Internal Server Error' }
//         };
//     }
// }