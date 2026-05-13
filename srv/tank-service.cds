using tankapp from '../db/schema';

service TankService @(path: '/tank') {

  entity Tanks as projection on tankapp.Tanks;

}