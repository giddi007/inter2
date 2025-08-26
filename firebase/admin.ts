import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

// Initialize Firebase Admin SDK
function initFirebaseAdmin() {
  const apps = getApps();

  if (!apps.length) {
    initializeApp({
      credential: cert({
        //  "project_id": "gidiprep-1a1e2",
        // "private_key_id": "a191a00bce7009b6f8145f4fe36b4824c60af449",
        //  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQC7xbXM4Weaw/Yw\ndMC3TbSOU+E/aDA0cFkVK+vhgfh7P0kY2XFnEQSZ/avfryN7S9aeqGHyRNfpPQL/\n7vx8OsrP4QUPRahXDaHiyCnroKDcAkRgGLTN9DE9kPLhJx0MJFFPefl/scZ5tptO\nT1/Qh/SUv00JLc4hO0AS2rovltSWgMyRmDM1QcgSOvYXiZog9hXWeNID9spFts2D\nFdWxmKEVlIyl1ZJoKXS5K7BLiJ00UuV7fskYcDBHVBe0PWQiDAmNAyGhlSmccuvL\nxMbyRj/Hkf/6vXC9UZ+WZtCCrepfgFgHzLmz02u0/8MhYCH8sbbyKMBj/MY5rJu8\nTKy2iKjXAgMBAAECggEAD+DqPMca4cWMfhCBc37Is/h35crDuMt/XQD303wQLSvu\n3IEWy+Zugy8mZ6YB1B1XqtcGYVxc/cZBCK+G/mJiYC3hJad4UtQ+SlUu5lQRBknS\nymWMdJYfy9sEDvIlzK8NiTEBXkEETaqZe4fOzG2SyzlaJFqRQdIm2vFQKVIR7CAX\nErf29gYelme96ywJDi6dWGl72LoKpvl4BFZ0IWEkyv1ePupy2vEKMBe97qWOH+Rq\nBhLIB66LrVIBsxqkDExoHtjorwkYQ+OKZYvgiHCrux9mfecBO4T25R9pyno9Yiz5\nxATR/iGLFfEY6eOROZhOeUACDl6L7HHeJqWk2zOjsQKBgQDigHL2Bu8elZXk6Fae\nKq9p92NcqUP8dgv/so9gskkUQ07SVKIBjn4zTCHubiDNbSxt2NZzyljtXk+gJaGp\n6VZehTitALQuagmFtjQOkXnDIBhNc4C53ubIYKFwKUkZ6az5LRYdyAUMw6neQ5k0\nljCjGec3WrM/+xW74xWAd36BmwKBgQDUOgY2WE7wOtnliUbt0ScBR8+CvY5XJDG7\nt0hCkAUUWDlKhIkgE2oqAAbMv5a1Mkre/f1SsmUUWqqHZWOA/dbQqm8bqfFdomRN\n6+MILzl+a0e8E4BhY1nSljUHM8qhI8VUpWE+kWHaq6sgUSTsm44ZxyR3R+WMwhA9\nx9tFtJ+XdQKBgQDBJoZidXFOZINprBPJV180/yj1aMa4MLZ0u4F3FTIqnGdIB7IL\nn8bQ2diJqdJBPBtKJUJjhael6+n9CHo/GeN0QSkept4AQp6SLtlfnwD1u5Xd3mRk\nnMezEmw46IwVE+dUqfUVOm/L/cMK7hxk8rrRK5K36pm3MtfK3JCGd+AihwKBgChV\n/uhFUHuIM/HUbY61udwccew/atZVIr6yzyEXjl+XhQwMtKNMDVl+N8yifVpi/Kf1\nTjhxf5SmxtKFCqxxkmqGeief3SgWvUmyE6xyjVLhwPiWHEhmQaQsuFduGI0X52F3\nLUxfBWIyTowN4B64UgHEP8IMAC0IlV2oppxRACQhAoGBALlIVPW00JYXPti/WQNk\nHRKdfCykRCtKgmkvikT4m5ZnzBjZnRi8F2BxfnJyYhcgKRpWT0TpmDWMXlpJx94w\nxYy7jU1UuSbZq0npbDOcfbmDPJ0eveKjPI/Y97rr1szUhQxArzGnsKP0ZcKCCw/D\nXI/ZU10xyNFKSMUijIXZ20Zx\n-----END PRIVATE KEY-----\n",
        // "client_email": "firebase-adminsdk-fbsvc@gidiprep-1a1e2.iam.gserviceaccount.com",
        projectId: process.env.FIREBASE_PROJECT_ID , 
        // "project_id": "gidiprep-1a1e2",
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      })
    });
  }

  return {
    auth: getAuth(),
    db: getFirestore(),
  };
}

export const { auth, db } = initFirebaseAdmin();
