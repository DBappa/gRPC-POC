const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');
const service1Definition = protoLoader.loadSync(
    path.join(__dirname, 'protos/proto1.proto'),
    { keepCase: true, longs: String, enums: String, defaults: true, oneofs: true }
  );
  
  const service2Definition = protoLoader.loadSync(
    path.join(__dirname, 'protos/proto2.proto'),
    { keepCase: true, longs: String, enums: String, defaults: true, oneofs: true }
  );
  

const Service1 = grpc.loadPackageDefinition(service1Definition).Service1;
const Service2 = grpc.loadPackageDefinition(service2Definition).Service2;

const Service1Client = new Service1('localhost:50051', grpc.credentials.createInsecure());
const Service2Client = new Service2('localhost:50052', grpc.credentials.createInsecure());

Service1Client.GetMessage({ first_name: "Santosh" }, (err, response) => {
    if (err)
        console.log(err);
    else
        console.log(response.res_message);
});

Service2Client.GetData({ id: 123 }, (err, response) => {
    if (err) console.error(err);
    else console.log('Service 2 Response:', response.data);
  });
  