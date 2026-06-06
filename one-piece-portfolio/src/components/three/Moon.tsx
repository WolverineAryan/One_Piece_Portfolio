export default function Moon() {
  return (
    <mesh position={[0, 15, -20]}>
      <sphereGeometry args={[3, 32, 32]} />
      <meshStandardMaterial
        emissive={"white"}
        emissiveIntensity={3}
      />
    </mesh>
  );
}